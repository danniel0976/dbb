import { redirect } from 'next/navigation'

export default async function BinderPage(props) {
  const params = await props.params;
  redirect(`/library?binder=${params.id}`)
}
