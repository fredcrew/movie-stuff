export async function checkLoginStatus() {
  try {
    const response = await fetch("/api/showAccount", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    if (response.status === 201) {
      return "My Profile";
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

// export async function handleSignUpSubmit(signUpFormData, event) {
//   event.preventDefault();

//   if (signUpFormData.Password !== signUpFormData.RepeatPassword) {
//     return { signUpMessage: "Passwords Need to Match" };

//     // setTimeout(() => {
//     //   return { signUpMessage: "" };
//     // }, 5000);
//     return;
//   }

//   if (
//     !signUpFormData.Password ||
//     !signUpFormData.RepeatPassword ||
//     !signUpFormData.UserName ||
//     !signUpFormData.FirstName ||
//     !signUpFormData.LastName ||
//     !signUpFormData.Email
//   ) {
//     return { signUpMessage: "Please Fill out all Forms" };
//     setTimeout(() => {
//       return { signUpMessage: "" };
//     }, 5000);
//     return;
//   }

//   try {
//     const response = await fetch("http://localhost:3000/api/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(signUpFormData),
//     });

//     if (response.status === 201) {
//       const message = {
//         signUpMessage: "Success, please Log In",
//         signUpSection: "LogOn",
//       };
//       return message;
//     } else if (response.status === 400) {
//       return { signUpMessage: "UserName already exists" };
//     } else if (response.status === 409) {
//       return { signUpMessage: "Email already exists" };
//     } else {
//       console.log("Failed:", response.status);
//     }
//   } catch (error) {
//     console.log("Error:", error);
//   }

//   // setTimeout(() => {
//   //   return { signUpMessage: "" };
//   // }, 5000);
// }
