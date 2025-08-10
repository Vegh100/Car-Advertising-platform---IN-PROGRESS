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
import SignIn from "./HandleSignInUp/SignIn";
import SignUp from "./HandleSignInUp/SignUp";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useRef } from "react";
import { useAuth } from "@/context/AuthContext";

function UserLogin() {
  console.log("itt");
  const [Loginemail, setEmail] = useState("");
  const [Loginpassword, setSignInPassword] = useState("");
  const [SignUpemail, setSignUpEmail] = useState("");
  const [SignUppassword, setPassword] = useState("");
  const [SignUprepassword, setRePassword] = useState("");
  const [SignUpUser, setUser] = useState("");
  const [LoginError, setLoginError] = useState<string | null>(null);
  const [LoginSuccess, setLoginSuccess] = useState<boolean>(true);
  const [PasswordSuccess, setPasswordSuccess] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { setIsLoggedIn, setIsUser } = useAuth();
  const navigate = useNavigate();
  const isSubmitting = useRef(false);

  async function handleSignIn(): Promise<void> {
    // console.log("TESZT: ",isLoading)
    // console.log("Sign IN ");
    // console.log(Loginemail, Loginpassword);
    setIsLoading(true);
    // console.log("MIVA??: ", isLoading)
    console.log(Loginemail, Loginpassword);
    const result = await SignIn({ email: Loginemail, password: Loginpassword });
    if (result.success) {
      //popupp fent
      toast.success("Sikeres bejelentkezés", {
        description: "Átirányítás folyamatban...",
      });
      setLoginError(null);
      setLoginSuccess(true);
      setPasswordSuccess(true);
      setIsLoggedIn(true);
      setIsUser?.(true);
      //localStorage.setItem("isLoggedIn", "true");
      setTimeout(() => {
        navigate("/dashboard");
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
    const result = await SignUp({
      email: SignUpemail,
      user: SignUpUser,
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
      setIsUser?.(true);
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
            <TabsTrigger value="asd" onClick={() => navigate("/loginCompany")}>
              Ceg
            </TabsTrigger>
            <TabsTrigger value="asd" disabled>
              User
            </TabsTrigger>
          </TabsList>
          <TabsContent value="SignIn">
            <Card>
              <CardHeader>
                <CardTitle>Jelentkezz be</CardTitle>
                <CardDescription>
                  Írd be az email címed vagy a felhasználó neved!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="space-y-1">
                  <Label htmlFor="E-mail">E-mail cím / Felhasználó Név</Label>
                  <Input
                    id="E-mail"
                    defaultValue="PedroDuarte@gmail.com"
                    onChange={(e) => {
                      setEmail(e.target.value);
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
            </Card>
          </TabsContent>
          <TabsContent value="SignUp">
            <Card>
              <CardHeader>
                <CardTitle>Hozd létre a fiókod</CardTitle>
                <CardDescription>
                  Add meg az adataidat és allítsd be a jelszavad!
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
                  <Label htmlFor="User">Felhasználó Név</Label>
                  <Input
                    id="User"
                    onChange={(e) => {
                      setUser(e.target.value);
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
