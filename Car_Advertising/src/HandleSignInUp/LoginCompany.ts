const rout = 'http://localhost:3000'//'https://caradvertising.onrender.com'

const LoginCompany = async ({
  azonosito,
  password,
}: {
  azonosito: string;
  password: string;
}) => {
  console.log("Utolso: ",azonosito,password)
  try {
    const response = await fetch(`${rout}/api/loginCompany`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: 'include',
      body: JSON.stringify({ azonosito, password }),
    });
    const data = await response.json();
    console.log("Ez:",data.message)
    if (response.ok) {
      console.log("Sikeres bejelentkezés:", data);
      return { success: true, message: data.message};
      // Token mentése, pl.: localStorage.setItem("token", data.token)
    } else {
      console.error("Hiba:", data.message);
      if (data.message === "Hibás email megadása"){
        return { success: false, which: 0, message: data.message};
      }else{
        return { success: false, which: 1, message: data.message};
      }
    }
  } catch (err) {
    console.error("Hálózati hiba:", err);
    return { success: false, message: "Hálózati hiba" };
  }
};

export default LoginCompany;
