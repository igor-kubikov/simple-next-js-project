'use client';

import { User } from "@/api/getCurrentUser/Interfaces/User";
import { Button, DialogTitle, Dialog, DialogActions, DialogContent } from "@mui/material";
import { useState } from "react";
import EditUserForm from "@/widgets/editUser/tsx/EditUserForm";

export default function EditProfile({ user }: { user: User }) {
    const [open, setOpen] = useState(false);

    function handleClose() {
        setOpen(false);
    };

    function handleOpen() {
        setOpen(true);
    }

    return (
        <div>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Изменение профиля</DialogTitle>
                <DialogContent>
                    <EditUserForm user={user} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Отмена</Button>
                </DialogActions>
            </Dialog>

            <Button variant="contained" color="primary" onClick={handleOpen}>Редактировать профиль</Button>
        </div>
    );
}