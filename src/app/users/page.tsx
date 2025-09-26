import getUsersListFetcher from "@/api/getUsersList/getUsersListFetcher";
import Paper from "@mui/material/Paper";
import { Metadata } from "next";
import Image from "next/image";
import styles from "./Users.module.scss";

export const metadata: Metadata = {
    title: "Пользователи",
    description: "Пользователи",
};

export default async function Users() {
    const usersList = await getUsersListFetcher();

    return (
        <div>
            <h1>Пользователи</h1>

            <p>
                На этой странице используется SSR
            </p>
            
            <div className={styles.usersList}>
                {usersList.map(user => (
                    <Paper key={user.id} sx={{ p: 1, }}>
                        <div>
                            <p>{user.name}</p>
                            <p>{user.email}</p>
                            <p>{user.phone}</p>
                        </div>

                        <Image
                            src={user.avatarUrl}
                            alt={user.name}
                            width={100}
                            height={100}
                            unoptimized
                        />
                    </Paper>
                ))}
            </div>
            
        </div>
    );
}