namespace GePro.API.Contracts
{
    public class SigninRequest
    {
        public string UserName { get; init; } = string.Empty;

        public string Password { get; init; } = string.Empty;
    }

    public record AuthTokenResponse(string AccessToken, DateTime ExpiresAt);
}
