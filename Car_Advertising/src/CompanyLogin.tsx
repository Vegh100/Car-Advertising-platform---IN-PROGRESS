import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import SignUpCompany from "./HandleSignInUp/SignUpCompany";
import LoginCompany from "./HandleSignInUp/LoginCompany";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useRef } from "react";
import { useAuth } from "@/context/AuthContext";

function UserLogin() {
  console.log("itt");
  const [LoginAzonosito, setAzonosito] = useState("");
  const [Loginpassword, setSignInPassword] = useState("");
  const [SignUpemail, setSignUpEmail] = useState("");
  const [SignUppassword, setPassword] = useState("");
  const [SignUprepassword, setRePassword] = useState("");
  const [SignUpAzonosito, setSignUpAzonosito] = useState("");
  const [SignUpName, setSignUpName] = useState("");
  const [LoginError, setLoginError] = useState<string | null>(null);
  const [LoginSuccess, setLoginSuccess] = useState<boolean>(true);
  const [PasswordSuccess, setPasswordSuccess] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { setIsLoggedIn, setIsCompany } = useAuth();
  const navigate = useNavigate();
  const isSubmitting = useRef(false);

  async function handleSignIn(): Promise<void> {
    // console.log("TESZT: ",isLoading)
    // console.log("Sign IN ");
    // console.log(Loginemail, Loginpassword);
    setIsLoading(true);
    // console.log("MIVA??: ", isLoading)
    console.log(LoginAzonosito, Loginpassword);
    const result = await LoginCompany({
      azonosito: LoginAzonosito,
      password: Loginpassword,
    });
    if (result.success) {
      //popupp fent
      toast.success("Sikeres bejelentkezés", {
        description: "Átirányítás folyamatban...",
      });
      setLoginError(null);
      setLoginSuccess(true);
      setPasswordSuccess(true);
      setIsLoggedIn(true);
      setIsCompany?.(true);
      //localStorage.setItem("isLoggedIn", "true");
      setTimeout(() => {
        navigate("/company/dashboard");
      }, 2000);
      console.log("Bejelentkezett user:", result.message, isLoading);
    } else {
      setLoginError(result.message);
      setLoginSuccess(false);
      if (result.which) {
        setPasswordSuccess(false);
      } else {
        setPasswordSuccess(true);
      }
      //popupp fent
      toast.error("Hiba", {
        description: result.message,
      });
      setTimeout(() => {
        //eltunteti a popuppot 5 masodpercen belul
        setLoginSuccess(true);
      }, 5000);
    }
    // console.log("Teszter2:", isLoading)
    isSubmitting.current = false;
    setIsLoading(false);
  }

  async function handleSignUp(): Promise<void> {
    console.log("Sign Up ");
    setIsLoading(true);
    console.log(SignUprepassword);
    const result = await SignUpCompany({
      email: SignUpemail,
      name: SignUpName,
      azonosito: SignUpAzonosito,
      password: SignUppassword,
      repassword: SignUprepassword,
    });
    setIsLoading(false);
    if (result.success) {
      //popupp fent
      toast.success("Sikeres regisztracio", {
        description: "Átirányítás folyamatban...",
      });
      setLoginError(null);
      setLoginSuccess(true);
      setIsLoggedIn(true);
      setIsCompany?.(true);
      //localStorage.setItem("isLoggedIn", "true");
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
      console.log("Regisztralt user:", result.message, isLoading);
    } else {
      setLoginError(result.message);
      setLoginSuccess(false);
      //popupp fent
      console.log("Hiba:", LoginError, result.message);

      toast.error("Hiba", {
        description: result.message,
      });
      setTimeout(() => {
        //eltunteti a popuppot 5 masodpercen belul
        setLoginSuccess(true);
      }, 5000);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto p-8">
      <div className="w-full max-w-md px-4">
        <Tabs defaultValue="SignIn" className="md:w-[22vw] w-[70vw]">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="SignIn">Bejelentkezés</TabsTrigger>
            <TabsTrigger value="SignUp">Regisztráció</TabsTrigger>
          </TabsList>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="asd" disabled>
              Ceg
            </TabsTrigger>
            <TabsTrigger value="asd" onClick={() => navigate("/login")}>
              User
            </TabsTrigger>
          </TabsList>
          <TabsContent value="SignIn">
            <Card>
              <CardHeader>
                <CardTitle>Jelentkezz be a ceg fiokba</CardTitle>
                <CardDescription>A ceg azonositot</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="space-y-1">
                  <Label htmlFor="Azonosito">Ceg azonosito</Label>
                  <Input
                    id="Azonosito"
                    defaultValue="XYZ123"
                    onChange={(e) => {
                      setAzonosito(e.target.value);
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="PasswordSignIn">Jelszó</Label>
                  <Input
                    id="PasswordSignIn"
                    type="password"
                    onChange={(e) => {
                      setSignInPassword(e.target.value);
                    }}
                  />
                  {!LoginSuccess && !PasswordSuccess && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>Hibas jelszo!!</AlertDescription>
                    </Alert>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleSignIn} disabled={isLoading}>
                  {" "}
                  {isLoading ? "Betöltés..." : "Bejelentkezés"}
                </Button>
              </CardFooter>
            </Card>{" "}
          </TabsContent>
          <TabsContent value="SignUp">
            <Card>
              <CardHeader>
                <CardTitle>Hozd létre a ceg fiokjat</CardTitle>
                <CardDescription>
                  Add meg a ceg adatait és allítsd be a jelszavat!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="space-y-1">
                  <Label htmlFor="E-mail">E-mail</Label>
                  <Input
                    id="E-mail"
                    onChange={(e) => {
                      setSignUpEmail(e.target.value);
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="Name">Ceg nev</Label>
                  <Input
                    id="Name"
                    onChange={(e) => {
                      setSignUpName(e.target.value);
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="Azonosito">Ceg azonosito</Label>
                  <Input
                    id="Azonosito"
                    onChange={(e) => {
                      setSignUpAzonosito(e.target.value);
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="Password">Jelszó</Label>
                  <Input
                    id="Password"
                    type="password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="RePassword">Jelszó megerősítés</Label>
                  <Input
                    id="RePassword"
                    type="password"
                    onChange={(e) => {
                      setRePassword(e.target.value);
                    }}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleSignUp}>Regisztráció</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
export default UserLogin;
