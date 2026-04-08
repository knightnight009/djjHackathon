using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SoftwareRequestPortal.Models;

namespace SoftwareRequestPortal.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SoftwareRequestsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public SoftwareRequestsController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/SoftwareRequests
    [HttpGet]
    public async Task<ActionResult<IEnumerable<SoftwareRequest>>> GetSoftwareRequests()
    {
        return await _context.SoftwareRequests.ToListAsync();
    }

    // GET: api/SoftwareRequests/5
    [HttpGet("{id}")]
    public async Task<ActionResult<SoftwareRequest>> GetSoftwareRequest(int id)
    {
        var softwareRequest = await _context.SoftwareRequests.FindAsync(id);

        if (softwareRequest == null)
        {
            return NotFound();
        }

        return softwareRequest;
    }

    // POST: api/SoftwareRequests
    [HttpPost]
    public async Task<ActionResult<SoftwareRequest>> PostSoftwareRequest(SoftwareRequest softwareRequest)
    {
        _context.SoftwareRequests.Add(softwareRequest);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetSoftwareRequest", new { id = softwareRequest.Id }, softwareRequest);
    }

    // PUT: api/SoftwareRequests/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutSoftwareRequest(int id, SoftwareRequest softwareRequest)
    {
        if (id != softwareRequest.Id)
        {
            return BadRequest();
        }

        _context.Entry(softwareRequest).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!SoftwareRequestExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/SoftwareRequests/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSoftwareRequest(int id)
    {
        var softwareRequest = await _context.SoftwareRequests.FindAsync(id);
        if (softwareRequest == null)
        {
            return NotFound();
        }

        _context.SoftwareRequests.Remove(softwareRequest);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool SoftwareRequestExists(int id)
    {
        return _context.SoftwareRequests.Any(e => e.Id == id);
    }
}