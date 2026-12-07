import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../style/register.scss";
import { useAuthClient } from "../hook/useAuthClient";
import { useSelector } from "react-redux"

const initialForm = {
  name: "",
  outletName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
};

const Field = ({ label, name, form, onChange, required = false, className = "", ...inputProps }) => (
  <div className={`client-register__field ${className}`.trim()}>
    <label htmlFor={name}>
      {label}
      {required && <span aria-hidden="true">*</span>}
    </label>
    <input
      id={name}
      name={name}
      value={form[name]}
      onChange={onChange}
      required={required}
      {...inputProps}
    />
  </div>
);

const Register = () => {
  const navigate = useNavigate()
  const { handleRegister } = useAuthClient()

  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const {loading} = useSelector((state) => state.authClient)

  // Two-way binding: input value <-> form state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { confirmPassword, address, landmark, city, state, pincode, ...rest } = form;

    const res = await handleRegister({
      ...rest,
      addressesDetail: { address, landmark, city, state, pincode },
    });

    if (res?.success) {
      setForm(initialForm)
      navigate("/login")
    }
  };

  if (loading) return <main><h1>Loading.......</h1></main>;

  const fieldProps = { form, onChange: handleChange };
  const passwordType = showPassword ? "text" : "password";

  return (
    <main className="client-register">
      <section className="client-register__panel" aria-label="Create a SupplyX account">
        <div className="client-register__content">
          <header className="client-register__header">
            <h2>Create your account</h2>
            <p>Set up your outlet profile to start ordering.</p>
          </header>

          <form className="client-register__form" onSubmit={handleSubmit}>
            <fieldset className="client-register__section">
              <legend>Your details</legend>

              <div className="client-register__grid">
                <Field label="Your name" name="name" autoComplete="name" placeholder="Full name" required {...fieldProps} />
                <Field label="Outlet name" name="outletName" autoComplete="organization" placeholder="e.g. The Green Table" required {...fieldProps} />
                <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@business.com" required {...fieldProps} />
                <Field label="Phone number" name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" placeholder="10 digit number" {...fieldProps} />

                <div className="client-register__field">
                  <label htmlFor="password">Password<span aria-hidden="true">*</span></label>
                  <div className="client-register__password-wrap">
                    <input
                      id="password"
                      name="password"
                      type={passwordType}
                      autoComplete="new-password"
                      placeholder="Min 8 characters"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="client-register__toggle"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <Field label="Confirm password" name="confirmPassword" type={passwordType} autoComplete="new-password" placeholder="Re-enter password" required {...fieldProps} />
              </div>
            </fieldset>

            <fieldset className="client-register__section">
              <legend>Delivery address</legend>

              <div className="client-register__grid">
                <Field className="client-register__field--wide" label="Street address" name="address" autoComplete="street-address" placeholder="Building, street, area" required {...fieldProps} />
                <Field label="Landmark" name="landmark" placeholder="Optional" {...fieldProps} />
                <Field label="City" name="city" autoComplete="address-level2" placeholder="City" required {...fieldProps} />
                <Field label="State" name="state" autoComplete="address-level1" placeholder="State" required {...fieldProps} />
                <Field label="Pincode" name="pincode" autoComplete="postal-code" inputMode="numeric" placeholder="6 digit pincode" required {...fieldProps} />
              </div>
            </fieldset>

            <button className="client-register__submit" type="submit">
              Create account
            </button>

            <p className="client-register__login">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
            <p className="client-register__terms">
              By creating an account, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Register;