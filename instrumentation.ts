export function register() {
  const configured =
    Boolean(process.env.SMTP_USER) &&
    Boolean(process.env.SMTP_PASS) &&
    Boolean(process.env.CONTACT_RECEIVER);

  console.info(
    configured
      ? "[mail] Contact mail function is running"
      : "[mail] Contact mail function is disabled: missing SMTP environment variables"
  );
}
