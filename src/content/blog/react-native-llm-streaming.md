---
title: "Streaming LLM responses in React Native"
date: "2025-02-20"
excerpt: "How to implement real-time streaming AI responses in your React Native app — covering fetch streams, state management, and smooth UI updates."
tags: ["React Native", "AI", "LLMs", "Streaming"]
---

# Streaming LLM responses in React Native

One of the most impactful UX improvements you can make to an AI chat app is streaming. Instead of waiting 5-10 seconds for a complete response, users see tokens appear in real-time — just like ChatGPT.

## The challenge on mobile

Streaming on web is straightforward with `EventSource` or `ReadableStream`. On React Native, we don't have the full Web Streams API, but we can use `fetch` with the `ReadableStream` body.

## Setting up the stream

```typescript
async function streamMessage(
  prompt: string,
  onToken: (token: string) => void,
  onComplete: () => void
) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      stream: true,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  if (!reader) return;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      onComplete();
      break;
    }

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

    for (const line of lines) {
      const data = line.replace("data: ", "");
      if (data === "[DONE]") continue;

      try {
        const json = JSON.parse(data);
        const token = json.choices[0]?.delta?.content;
        if (token) onToken(token);
      } catch {
        // ignore parse errors on incomplete chunks
      }
    }
  }
}
```

## State management

The key to smooth streaming is accumulating tokens correctly:

```typescript
const [messages, setMessages] = useState<Message[]>([]);
const [isStreaming, setIsStreaming] = useState(false);

const sendMessage = async (text: string) => {
  // Add user message
  setMessages((prev) => [...prev, { role: "user", content: text }]);

  // Add empty assistant message
  const assistantId = Date.now().toString();
  setMessages((prev) => [
    ...prev,
    { id: assistantId, role: "assistant", content: "" },
  ]);

  setIsStreaming(true);

  await streamMessage(
    text,
    (token) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: m.content + token } : m
        )
      );
    },
    () => setIsStreaming(false)
  );
};
```

## Smooth scrolling

Auto-scrolling to the bottom as tokens arrive:

```typescript
const flatListRef = useRef<FlatList>(null);

// Scroll on new content
useEffect(() => {
  if (isStreaming) {
    flatListRef.current?.scrollToEnd({ animated: false });
  }
}, [messages, isStreaming]);
```

## Typing indicator

Show a blinking cursor while streaming:

```tsx
function StreamingCursor({ visible }: { visible: boolean }) {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!visible) return;
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [visible]);

  if (!visible) return null;
  return <Animated.Text style={[styles.cursor, { opacity }]}>▌</Animated.Text>;
}
```

## Cancellation

Always implement cancellation — users will tap "stop" mid-stream:

```typescript
const abortControllerRef = useRef<AbortController | null>(null);

const stopStreaming = () => {
  abortControllerRef.current?.abort();
  setIsStreaming(false);
};

// Pass signal to fetch
const response = await fetch(url, {
  signal: abortControllerRef.current.signal,
  // ...
});
```

## Conclusion

Streaming dramatically improves perceived performance in AI chat apps. The implementation is straightforward once you understand how to handle `ReadableStream` on React Native. The main things to get right are token accumulation (avoid full re-renders), smooth scrolling, and cancellation support.
