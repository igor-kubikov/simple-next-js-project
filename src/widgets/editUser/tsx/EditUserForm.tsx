import { Alert, Box, Button, styled, TextField } from '@mui/material';
import { FormikProps, useFormik } from 'formik';
import React, { ChangeEvent, useState } from 'react';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { User } from '@/api/getCurrentUser/Interfaces/User';
import { updateUserAction } from '@/actions/user/update/updateUserAction';

export interface EditProfileFormValuesInterface {
    file: File | null,
    name: string,
    email: string,
    phone: string,
}

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

export default function EditUserForm({ user }: { user: User }) {

    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const editProfileForm: FormikProps<EditProfileFormValuesInterface> = useFormik<EditProfileFormValuesInterface>({
        initialValues: {
            file: null,
            name: user.name,
            email: user.email,
            phone: user.phone,
        },
        validate: values => {
            if (values.file && values.file.size > 1000000) {
                editProfileForm.errors.file = "Файл не может быть больше 1 Мб";
            } else {
                delete editProfileForm.errors.file;
            }

            if (values.name.trim() === "") {
                editProfileForm.errors.name = "Имя не может быть пустым";
            } else {
                delete editProfileForm.errors.name;
            }

            if (values.email.trim() === "") {
                editProfileForm.errors.email = "Email не может быть пустым";
            } else {
                delete editProfileForm.errors.email;
            }

            if (values.phone.trim() === "") {
                editProfileForm.errors.phone = "Телефон не может быть пустым";
            } else {
                delete editProfileForm.errors.phone;
            }

        },
        onSubmit: async (values) => {
            setIsLoading(true);

            try {
                await updateUserAction(values, user.id);
                setIsSuccess(true);                
            } catch (error) {
                console.error("Ошибка при обновлении пользователя:", error);
            }

            setIsLoading(false);
        },
    });

    function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
        const files = event.target.files;

        if (files === null || files.length === 0) {
            editProfileForm.setFieldValue("file", null);
            return;
        }

        const selectedFile = files[0];
        editProfileForm.setFieldValue("file", selectedFile);
    }

    return (
        <form onSubmit={editProfileForm.handleSubmit}>

            <Button component="label" variant="contained" startIcon={<AttachFileIcon />}>
                Выберите файл
                <VisuallyHiddenInput type="file"
                    onChange={handleFileChange}
                />
            </Button>

            {editProfileForm.values.file === null ? (
                <Alert severity="info" sx={{mt: 1,}}>Файл не выбран</Alert>
            ) : (
                <Alert severity="success" sx={{mt: 1,}}>
                    Выбран файл: {editProfileForm.values.file.name} ({Math.round(editProfileForm.values.file.size / 1024)} KB)
                </Alert>
            )}

            {editProfileForm.errors.file && <Alert severity="error" sx={{mt: 1,}}>{editProfileForm.errors.file}</Alert>}
            
            <Box sx={{mt: 2,}}>
                <TextField
                    id="name"
                    name="name"
                    label="Имя"
                    value={editProfileForm.values.name}
                    onChange={editProfileForm.handleChange}
                    error={!!editProfileForm.errors.name}
                    helperText={editProfileForm.errors.name}
                />
            </Box>
            
            <Box sx={{mt: 2,}}>
                <TextField
                    id="email"
                    name="email"
                    label="Email"
                    value={editProfileForm.values.email}
                    onChange={editProfileForm.handleChange}
                    error={!!editProfileForm.errors.email}
                    helperText={editProfileForm.errors.email}
                />
            </Box>
            
            <Box sx={{mt: 2,}}>
                <TextField
                    id="phone"
                    name="phone"
                    label="Телефон"
                    value={editProfileForm.values.phone}
                    onChange={editProfileForm.handleChange}
                    error={!!editProfileForm.errors.phone}
                    helperText={editProfileForm.errors.phone}
                />
            </Box>
            
            <Button 
                sx={{mt: 2,}} 
                type="submit" 
                variant="contained" 
                color="primary"
                loading={isLoading}
            >Сохранить</Button>

            {isSuccess && <Alert severity="success" sx={{mt: 2,}}>Профиль успешно обновлен</Alert>}
        </form>
    )
}