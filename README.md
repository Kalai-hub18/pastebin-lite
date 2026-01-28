# Pastebin Lite

A secure, fast, and ephemeral pastebin service built with Next.js.

## 🚀 How to Run Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add your Redis credentials and base URL:
   ```env
   UPSTASH_REDIS_REST_URL="your-upstash-url"
   UPSTASH_REDIS_REST_TOKEN="your-upstash-token"
   NEXT_PUBLIC_BASE_URL="http://localhost:3000"
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Open the App**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 💾 Persistence Layer

This project uses **Redis** (specifically Upstash Redis) as the persistence layer.

- **Why Redis?**
  - **Speed**: In-memory storage ensures extremely fast read/write operations for ephemeral data.
  - **TTL Support**: Native support for Time-To-Live (TTL) handling, making it perfect for auto-expiring pastes.
  - **Key-Value Structure**: Ideal for storing simple paste content mapped to unique IDs.

## 🎨 Design Decisions

1. **Client-Side Expiration Calculation**
   - The frontend calculates the "Time Remaining" dynamically using the `expiresAt` timestamp. keeping the UI reactive without constantly polling the server.

2. **Light & Elegant Glassmorphism Theme**
   - Moved away from the standard dark mode to a premium "Light & Elegant" aesthetic.
   - Uses semi-transparent white cards with backdrop blur (`backdrop-filter: blur(20px)`).
   - Soft gradient accents (Purple/Pink) to create depth and visual interest.

3. **UUID for IDs**
   - Uses `crypto.randomUUID()` to generate collision-resistant, unique identifiers for each paste.

4. **Ephemeral by Design**
   - Pastes are designed to be temporary. The system supports both time-based expiration (`ttl_seconds`) and view-based expiration (`max_views`).
