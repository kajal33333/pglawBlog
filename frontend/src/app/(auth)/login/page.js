// import LoginForm from '@/app/components/LoginForm'
// import React from 'react'

// export async function generateMetadata({ params }) {
//   return {
//     title: " Login - Royal Expeditions",
//   };
// }

// const page = () => {
//   return (
//     <>
//       <LoginForm/>
//     </>
//   )
// }

// export default page

import LoginForm from "@/app/components/LoginForm";

export const metadata = {
  title: "Login - Royal Expeditions",
};

export default function LoginPage() {
  return <LoginForm />;
}