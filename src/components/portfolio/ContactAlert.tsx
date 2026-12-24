type ContactAlertProps = {
  type: "success" | "error";
  message: string;
};

export default function ContactAlert({ type, message }: ContactAlertProps) {
  const styles =
    type === "success"
      ? "border-teal bg-surface text-ink"
      : "border-danger bg-surface text-danger";

  return (
    <p
      role={type === "success" ? "status" : "alert"}
      className={`mb-6 rounded-lg border p-4 font-medium ${styles}`}
    >
      {message}
    </p>
  );
}
