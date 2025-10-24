import {AuthOptions} from 'next-auth'
import CredentialsProvider from "next-auth/providers/credentials"
import { jwtDecode } from 'jwt-decode';



export const authOptions:AuthOptions={
    secret: process.env.AUTH_SECRET,
    pages:{
        signIn:"/login"
    },


    providers:[
        CredentialsProvider({
       name: 'Credentials',
      credentials: {
      email: { label: "email", type: "email", placeholder: "email" },
      password: { label: "Password", type: "password" }
    },
    authorize:async function(credentials){
        const response=await fetch(`${process.env.NEXTAUTH_API_BASE_URL}/api/v1/auth/signin`,{
            method:'post',
            body:JSON.stringify({
                email: credentials?.email,
                password: credentials?.password
            }),
            headers:{"Content-Type":"application/json"}
        })
        const pylode= await response.json()
        

        if(pylode.message ==='success'){


            const {id}:{id:string}=jwtDecode(pylode.token)
            return {
                id:id,
                user:pylode.user,
                token:pylode.token
            }
        }throw new Error(pylode.Message || "faild on login")
    }

        })
    ],
    callbacks:{
            async jwt({ token, user }) {

                if(user){
                    token.user=user?.user
                    token.token=user?.token
                }
      return token
    },
    async session({ session, token }) {
        if(token){
            session.user=token?.user
        }

      return session
    },

    },

}