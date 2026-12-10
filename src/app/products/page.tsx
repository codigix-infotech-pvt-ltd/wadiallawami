import { redirect } from "next/navigation";

export default function ProductsIndexPage() {
  // Redirect to the default product category
  redirect("/products/pots-planters");
}
