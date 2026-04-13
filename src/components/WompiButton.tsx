import Script from "next/script"

interface WompiProps {
  amountInCents: number
  reference: string
  email: string
}

function WompiButton({ amountInCents, reference, email }: WompiProps) {
  const publicKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY

  return (
    <>
      <Script src="https://checkout.wompi.co/widget.js" strategy="lazyOnload" />

      <form>
        <script>
          data-wompi-button
          data-public-key={publicKey}
          data-currency={"COP"}
          data-amount-in-cents={amountInCents}
          data-reference={reference}
          data-customer-email={email}
        </script>
      </form>
    </>
  )
}

export default WompiButton