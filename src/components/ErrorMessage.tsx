import type { ErrorMessageProps } from "../types/recipeTypes";

export default function ErrorMessage( {message = "Something went wrong"}: ErrorMessageProps) {
   return <p className="error-message">{message}</p>
}