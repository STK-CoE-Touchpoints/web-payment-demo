import { PaymentFormWeb } from '@shared-payment-platform/payment-ui-web';

export default function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        padding: 24,
      }}
    >
      <section style={{ width: '100%', maxWidth: 480 }}>
        <h1
          style={{
            fontFamily: 'ui-sans-serif, system-ui, sans-serif',
            fontSize: 28,
            marginBottom: 12,
            color: '#0f172a',
          }}
        >
          Web Payment Demo
        </h1>
        <p
          style={{
            fontFamily: 'ui-sans-serif, system-ui, sans-serif',
            color: '#334155',
            marginBottom: 16,
          }}
        >
          Consumidor externo usando el submodule shared-payment-platform.
        </p>

        <PaymentFormWeb
          currency="MXN"
          cardHolder="Demo Customer"
          onSuccess={(result) => {
            console.log('Pago exitoso:', result);
          }}
          onError={(result) => {
            console.error('Pago fallido:', result);
          }}
        />
      </section>
    </main>
  );
}
