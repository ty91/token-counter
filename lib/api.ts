type CountTokensRequest = {
  model: string;
  system?: string;
  messages: { role: "user"; content: string }[];
};

type CountTokensResponse = {
  input_tokens: number;
};

export async function countTokens(
  params: CountTokensRequest,
): Promise<CountTokensResponse> {
  const res = await fetch("/api/count-tokens", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      (body as { error?: string }).error ?? `HTTP ${res.status}`,
    );
  }

  return res.json() as Promise<CountTokensResponse>;
}
