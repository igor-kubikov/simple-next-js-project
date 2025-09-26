"use server";

import { currentUserTag } from "@/config/tags";
import { revalidateTag } from "next/cache";

export interface UpdateUserPayloadInterface {
    file: File | null,
    name: string,
    email: string,
    phone: string,
}

export async function updateUserAction(payload: UpdateUserPayloadInterface, userId: number): Promise<{id: number}> {
    const formData = new FormData();
    
    if (payload.file) {
        formData.append("file", payload.file);
    }

    formData.append("id", userId.toString());
    formData.append("name", payload.name);
    formData.append("email", payload.email);
    formData.append("phone", payload.phone);

    const response = await fetch(`https://jsonplaceholder.typicode.com/users`, {
        method: "POST",
        body: formData, // Отправляем FormData вместо JSON
    });

    if (!response.ok) {
        console.error('Ошибка при обновлении пользователя');
    } else {
        revalidateTag(currentUserTag);
    }

    const result = await response.json();
    return result;
}