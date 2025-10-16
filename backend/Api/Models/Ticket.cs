using System.ComponentModel.DataAnnotations;

namespace Api.Models
{
    public class Ticket
    {
        public int Id { get; set; }
        
        [Required]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        public string Description { get; set; } = string.Empty;
        
        public string Status { get; set; } = "Pending"; // "Pending", "InProgress", "Resolved"
        
        public string Priority { get; set; } = "Medium"; // "Low", "Medium", "High"
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime? UpdatedAt { get; set; }
        
        // Foreign key
        public int UserId { get; set; }
        
        // Navigation property
        public User User { get; set; } = null!;
    }
}

