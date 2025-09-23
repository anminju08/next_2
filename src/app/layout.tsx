   //app/layout.tsx
   import ReactQueryProvider from "./config/ClientProviders";
   import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
  
   export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
   <html>
   <body>
  <ReactQueryProvider>
    {children}
    <ReactQueryDevtools initialIsOpen={true} />
  </ReactQueryProvider>
   </body>
   </html>
   )
}