import getCurrentUserFetcher from "@/api/getCurrentUser/getCurrentUserFetcher";
import { Metadata } from "next";
import Image from "next/image";
import EditProfile from "@/features/profile/editProfile/tsx/EditProfile";

export const metadata: Metadata = {
    title: "Профиль",
    description: "Профиль пользователя",
};

export default async function Profile() {
  const user = await getCurrentUserFetcher();

  return (
    <div>
        <h1>Профиль</h1>

        <p>На этой странице используется CSR</p>
        
        <div>
          <Image
            src={user.avatarUrl}
            alt={user.name}
            width={100}
            height={100}
            unoptimized
          />
        </div>

        <h2>Имя: {user.name}</h2>
        <p>Email: {user.email}</p>
        <p>Телефон: {user.phone}</p>

        <EditProfile user={user} />
    </div>
    );
}