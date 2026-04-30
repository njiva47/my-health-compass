import { useEffect, useState } from "react";

export function useHealthData<T>(read: () => T): T {
  const [value, setValue] = useState<T>(() => read());
  useEffect(() => {
    const update = () => setValue(read());
    update();
    window.addEventListener("health:update", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("health:update", update);
      window.removeEventListener("storage", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}
