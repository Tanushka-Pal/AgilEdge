// import { withAuth } from "next-auth/middleware"
// import { NextResponse } from "next/server"

// export default withAuth(
//   function middleware(req) {
//     try {
//       const token = req.nextauth.token
//       const isAuth = !!token
//       const isAuthPage = req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/register")
//       const isDashboardPage = req.nextUrl.pathname.startsWith("/dashboard")

//       // Redirect authenticated users away from auth pages
//       if (isAuthPage) {
//         if (isAuth) {
//           return NextResponse.redirect(new URL("/dashboard", req.url))
//         }
//         return null
//       }

//       // Protect dashboard routes
//       if (isDashboardPage) {
//         if (!isAuth) {
//           return NextResponse.redirect(new URL("/login", req.url))
//         }
//       }

//       return null
//     } catch (error) {
//       // If there's an error with auth, just allow the request to continue
//       console.error("Middleware error:", error)
//       return null
//     }
//   },
//   {
//     callbacks: {
//       authorized: ({ token }) => {
//         // Allow all requests, we'll handle auth logic in the middleware function
//         return true
//       },
//     },
//   }
// )

// export const config = {
//   matcher: ["/dashboard/:path*", "/login", "/register"],
// }

// Disable middleware for now
export default function middleware() {
  return null
}

export const config = {
  matcher: [],
} 