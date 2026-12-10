import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


// axiosInstance().get('/your-endpoint', {
//   headers: { m_id: 'your_dynamic_value' },
// });
