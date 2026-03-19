'use server';

export async function submitForm(data: any) {
  console.log('Form Submitted:', data);

  // simulate delay (like API call)
  await new Promise((res) => setTimeout(res, 1000));

  return { success: true };
}