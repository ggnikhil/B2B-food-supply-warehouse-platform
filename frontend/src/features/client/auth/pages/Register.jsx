import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../style/register.scss";

// Apne backend ka route yahan likho (app.js me jo mount path hai wahi)
const REGISTER_URL = "/api/client/auth/register";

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

// Sirf digits wale fields
const digitFields = { phone: 10, pincode: 6 };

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
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = digitFields[name]
      ? value.replace(/\D/g, "").slice(0, digitFields[name])
      : value;

    setForm((previous) => ({ ...previous, [name]: next }));
    if (error) setError("");
  };

  const validate = () => {
    if (form.password.length < 8) return "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword) return "Passwords do not match";
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) return "Enter a valid 10 digit mobile number";
    if (!/^\d{6}$/.test(form.pincode)) return "Pincode must be 6 digits";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const message = validate();
    if (message) return setError(message);

    const { name, outletName, email, password, phone, address, landmark, city, state, pincode } = form;

    try {
      setLoading(true);

      const response = await fetch(REGISTER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          outletName: outletName.trim(),
          email: email.trim().toLowerCase(),
          password,
          phone: phone || undefined,
          addressesDetail: {
            address: address.trim(),
            landmark: landmark.trim() || undefined,
            city: city.trim(),
            state: state.trim(),
            pincode,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed. Please try again.");
        return;
      }

      navigate("/login");
    } catch {
      setError("Server not reachable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
              <legend> Your details</legend>

              <div className="client-register__grid">
                <Field label="Your name" name="name" autoComplete="name" placeholder="Full name" required {...fieldProps} />
                <Field label="Outlet name" name="outletName" autoComplete="organization" placeholder="e.g. The Green Table" required {...fieldProps} />
                <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@business.com" required {...fieldProps} />

                <div className="client-register__field">
                  <label htmlFor="phone">Phone number</label>
                  <div className="client-register__prefix">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      placeholder="10 digit number"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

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
                      onClick={() => setShowPassword((visible) => !visible)}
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

            {error && <p className="client-register__error" role="alert">{error}</p>}

            <button className="client-register__submit" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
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