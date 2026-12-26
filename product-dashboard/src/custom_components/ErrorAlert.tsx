import styles from "./Form.module.css";

type ErrorAlertProps = {
  messages: string[];
};

// Shows backend / network errors. Shows nothing when the list is empty.
export default function ErrorAlert({ messages }: ErrorAlertProps) {
  if (messages.length === 0) return null;

  return (
    <div role="alert" className={styles.error}>
      {messages.length === 1 ? (
        <p>{messages[0]}</p>
      ) : (
        <ul style={{ listStyle: "disc", paddingLeft: "1.25rem" }}>
          {messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
