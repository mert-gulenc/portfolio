---
title: "Expo Router v4: File-based routing for React Native"
date: "2025-03-15"
excerpt: "A deep dive into Expo Router's file-based routing system — how it works, how to structure your app, and tips for handling authentication flows."
tags: ["Expo", "React Native", "Routing"]
---

# Expo Router v4: File-based routing for React Native

If you've been building React Native apps for a while, you know the pain of manually wiring up navigation with React Navigation. Expo Router changes the game by bringing file-based routing — the same paradigm that made Next.js so popular — to mobile.

## What is Expo Router?

Expo Router is a routing library built on top of React Navigation. Instead of defining your routes in code, you create files in an `app/` directory and the routes are automatically generated.

```
app/
  index.tsx          → /
  about.tsx          → /about
  (auth)/
    login.tsx        → /login
    signup.tsx       → /signup
  (tabs)/
    home.tsx         → /home
    profile.tsx      → /profile
  [id].tsx           → /:id
```

## Setting up

```bash
npx create-expo-app my-app --template tabs
```

This gives you a project with Expo Router pre-configured and a tab layout out of the box.

## Layouts

Every directory can have a `_layout.tsx` file that wraps all routes in that directory:

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
```

## Authentication flows

One of the most common patterns is protecting routes. With Expo Router, you can do this in your root layout:

```tsx
// app/_layout.tsx
import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function RootLayout() {
  const { user, loading } = useAuth();

  if (loading) return <SplashScreen />;

  return (
    <Stack>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Screen name="(auth)" />
    </Stack>
  );
}
```

## Deep linking

Expo Router handles deep linking automatically. Every route in your app is a URL. This is huge for features like:

- Push notification navigation
- Universal links
- Share sheets

```tsx
import { router } from "expo-router";

// Navigate programmatically
router.push("/profile/123");
router.replace("/(tabs)/home");
```

## Tips

**1. Use route groups `(group)` to organize without affecting URLs**

```
app/
  (marketing)/
    index.tsx    → /
    about.tsx    → /about
  (app)/
    dashboard.tsx → /dashboard
```

**2. Typed routes**

Enable typed routes in `app.json`:

```json
{
  "expo": {
    "experiments": {
      "typedRoutes": true
    }
  }
}
```

Now `router.push("/")` is type-checked against your actual file structure.

**3. Don't over-nest**

File-based routing can tempt you into deep nesting. Keep your structure flat when possible — 2-3 levels deep is usually enough.

## Conclusion

Expo Router has matured significantly and is now the recommended way to handle navigation in new Expo projects. The file-based approach makes your project structure self-documenting, simplifies deep linking, and makes sharing links between platforms trivial.

Start with `create-expo-app --template tabs` and you'll have a production-ready navigation setup in minutes.
