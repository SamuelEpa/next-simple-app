'use server';
import { redirect } from 'next/navigation';


const authenticacion = async (
  prevState: string | undefined,
  formData: FormData,
) => {
  const username = String(formData.get('username') ?? '');
  const password = String(formData.get('password') ?? '');


  await new Promise((resolve) => setTimeout(resolve, 500));

  if (username !== 'user' || password !== 'contra123') {
    return 'Credenciales incorrectas';
  }

  redirect('/feed');
}

export default authenticacion