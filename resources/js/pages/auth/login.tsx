import { Form, Head } from '@inertiajs/react';
import { login } from '@/actions/App/Http/Controllers/Auth/AuthController'
import { Button } from "@/components/button";
export default function Login() {
    return (
        <>
            <Head title="Entrar"></Head>
            <h1>Entrar</h1>

            <Form {...login.form()} resetOnError={['password']}>
                {({errors, processing}) => (
                    <>
                        <label className="label" htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="field"
                            aria-invalid={!!errors.email}
                        />
                        {errors.email && <p className="field-error">{errors.email}</p> }

                        <label className="label" htmlFor="password">Senha</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="field"
                            aria-invalid={!!errors.password}
                        />
                        {errors.password && <p className="field-error">{errors.password}</p> }

                        <Button type="submit" disabled={processing}>Entrar</Button>
                    </>
                )}

            </Form>
        </>
    );
}
