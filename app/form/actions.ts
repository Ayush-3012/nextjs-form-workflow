import { fullFormSchema } from "../lib/schema";

export async function submitForm(data: unknown) {
  const parsed = fullFormSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  console.log("Final form submission:", parsed.data);

  return {
    success: true,
  };
}
