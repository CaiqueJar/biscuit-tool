import { Form, Head } from '@inertiajs/react';
import { login } from '@/actions/App/Http/Controllers/Auth/AuthController'
import { Button } from "@/components/button";
export default function Login() {
    return (
        <div className="content">
            <Head title="Entrar"></Head>
            <h1>Entrar</h1>

            <Form {...login.form()} resetOnError={['password']}>
                {({errors, processing}) => (
                    <div className="flex flex-col gap-2">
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

                        <label className="label inline-flex items-center gap-1" htmlFor="remember">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                aria-invalid={!!errors.password}
                            />
                            Lembrar meu acesso
                        </label>


                        <Button type="submit" disabled={processing}>Entrar</Button>
                    </div>
                )}

            </Form>
        </div>
    );
}
