const rout = 'http://localhost:3000'//'https://caradvertising.onrender.com'

const Logout = async () => {
    try {
        const response = await fetch(`${rout}/api/logout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
        });
        const data = await response.json();
        if (response.ok) {
            console.log("Sikeres kijelentkezés:", data);
            return { success: true, message: data.message };
        } else {
            console.error("Hiba:", data.message);
            return { success: false, message: data.message };
        }
    }
    catch (err) {
        console.error("Hálózati hiba:", err);
        return { success: false, message: "Hálózati hiba" };
    }
};

export default Logout;
