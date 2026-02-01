import { useSearchParams, useRouter } from "next/navigation";

export default function useQueryState(key: string) {
  const params = useSearchParams();
  const router = useRouter();
  const value = params.get(key) ?? "";

  const setValue = (nextValue: string) => {
    const next = new URLSearchParams(params.toString());
    if (nextValue) {
      next.set(key, nextValue);
    } else {
      next.delete(key);
    }
    router.replace(`?${next.toString()}`);
  };

  return [value, setValue] as const;
}
