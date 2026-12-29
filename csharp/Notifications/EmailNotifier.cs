namespace ShopFlow.Notifications;

public class EmailNotifier
{
    private const int MaxEmailsPerHour = 5;
    private readonly Dictionary<string, List<DateTime>> _sent = new();

    public bool TrySendShipped(string customerEmail, string orderId, DateTime now)
    {
        var history = _sent.GetValueOrDefault(customerEmail) ?? new List<DateTime>();
        history.RemoveAll(t => now - t > TimeSpan.FromHours(1));
        if (history.Count >= MaxEmailsPerHour) return false;

        history.Add(now);
        _sent[customerEmail] = history;
        Console.WriteLine($"Order {orderId} has shipped. Email sent to {customerEmail}.");
        return true;
    }
}
