using Api.DTOs;
using Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TicketsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TicketsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetTickets()
        {
            try
            {
                var userId = GetCurrentUserId();
                var userRole = GetCurrentUserRole();

                List<Ticket> tickets;

                if (userRole == "Admin")
                {
                    // Admin can see all tickets
                    tickets = await _context.Tickets
                        .Include(t => t.User)
                        .OrderByDescending(t => t.CreatedAt)
                        .ToListAsync();
                }
                else
                {
                    // Regular users can only see their own tickets
                    tickets = await _context.Tickets
                        .Include(t => t.User)
                        .Where(t => t.UserId == userId)
                        .OrderByDescending(t => t.CreatedAt)
                        .ToListAsync();
                }

                var ticketDtos = tickets.Select(t => new TicketResponseDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Status = t.Status,
                    Priority = t.Priority,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt,
                    UserName = $"{t.User.FirstName} {t.User.LastName}",
                    UserEmail = t.User.Email
                }).ToList();

                return Ok(ticketDtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateTicket([FromBody] CreateTicketDto createTicketDto)
        {
            try
            {
                var userId = GetCurrentUserId();

                var ticket = new Ticket
                {
                    Title = createTicketDto.Title,
                    Description = createTicketDto.Description,
                    Priority = createTicketDto.Priority,
                    UserId = userId,
                    Status = "Pending"
                };

                _context.Tickets.Add(ticket);
                await _context.SaveChangesAsync();

                var ticketDto = new TicketResponseDto
                {
                    Id = ticket.Id,
                    Title = ticket.Title,
                    Description = ticket.Description,
                    Status = ticket.Status,
                    Priority = ticket.Priority,
                    CreatedAt = ticket.CreatedAt,
                    UpdatedAt = ticket.UpdatedAt,
                    UserName = "", // Will be populated by the client
                    UserEmail = ""
                };

                return CreatedAtAction(nameof(GetTickets), new { id = ticket.Id }, ticketDto);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTicket(int id, [FromBody] UpdateTicketDto updateTicketDto)
        {
            try
            {
                var userId = GetCurrentUserId();
                var userRole = GetCurrentUserRole();

                var ticket = await _context.Tickets.FindAsync(id);
                if (ticket == null)
                {
                    return NotFound(new { message = "Ticket not found" });
                }

                // Only admin or ticket owner can update
                if (userRole != "Admin" && ticket.UserId != userId)
                {
                    return Forbid();
                }

                // Update fields
                if (!string.IsNullOrEmpty(updateTicketDto.Title))
                    ticket.Title = updateTicketDto.Title;
                
                if (!string.IsNullOrEmpty(updateTicketDto.Description))
                    ticket.Description = updateTicketDto.Description;
                
                if (!string.IsNullOrEmpty(updateTicketDto.Status))
                    ticket.Status = updateTicketDto.Status;
                
                if (!string.IsNullOrEmpty(updateTicketDto.Priority))
                    ticket.Priority = updateTicketDto.Priority;

                ticket.UpdatedAt = DateTime.UtcNow;

                await _context.SaveChangesAsync();

                return Ok(new { message = "Ticket updated successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        private int GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            return int.Parse(userIdClaim ?? "0");
        }

        private string GetCurrentUserRole()
        {
            return User.FindFirst(ClaimTypes.Role)?.Value ?? "User";
        }
    }
}

