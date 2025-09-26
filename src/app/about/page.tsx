import getAboutCompanyFetcher from "@/api/getAboutCompany/getAboutCompanyFetcher";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "О компании",
    description: "О компании",
};

export const revalidate = 60;

export default async function About() {
    const about = await getAboutCompanyFetcher();
    
    return (
        <div>
            <h1>О компании</h1>

            <p>На этой странице используется ISR</p>

            <p>
                {about.body}
            </p>

            <p>
                Последнее обновление: {about.lastModified}
            </p>
        </div>
    );
}   



