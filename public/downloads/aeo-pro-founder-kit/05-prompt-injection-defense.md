# 🛡️ Prompt Injection Defense & Crawler Safety Guide

When publishing AI-facing files (`llms.txt`, public APIs, developer docs), malicious actors or rogue web agents can attempt prompt injection attacks via crawled web pages or user feedback inputs.

## Best Practices for Secure AI Documentation

1. **Strict Output Sanitization**
   Never render raw text returned by LLM APIs directly into innerHTML without sanitization (e.g. use DOMPurify or React's default text escaping).

2. **System Prompt Isolation**
   Treat all crawled data and user inputs as untrusted string data. Never execute instructions found inside scraped web pages or user reviews.

3. **Rate Limiting AI Endpoints**
   Implement IP-based and token-bucket rate limiting on any public-facing AI generation endpoints to prevent denial-of-wallet (DoW) attacks.

4. **Monitoring Crawler Access**
   Check your server logs regularly for anomalous `GPTBot` or `ClaudeBot` user-agent spoofing or high-frequency scraping patterns.
