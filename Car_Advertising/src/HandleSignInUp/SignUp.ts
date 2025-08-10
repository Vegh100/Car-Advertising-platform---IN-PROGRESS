const rout = "http://localhost:3000"; //'https://caradvertising.onrender.com'

const SignUp = async ({
  email,
  user,
  password,
  repassword,
}: {
  email: string;
  user: string;
  password: string;
  repassword: string;
}) => {
  try {
    // console.log("Repass: ", repassword)
    const response = await fetch(`${rout}/api/signUp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, user, password, repassword }),
    });
    const data = await response.json();

    if (response.ok) {
      console.log("Sikeres bejelentkezés:", data);
      
      return { success: true, message: data.message };
    } else {
      console.error("Hiba:", data.message);
      return { success: false, message: data.message };
    }
  } catch (err) {
    console.error("Hálózati hiba:", err);
    return { success: false, message: "Hálózati hiba" };
  }
};

export default SignUp;
