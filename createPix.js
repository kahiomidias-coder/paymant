import axios from "axios";

export default async function handler(req, res) {
  try {
    const { valor } = req.body;

    const config = {
      headers: {
        Authorization: "pk_eb11d910b0427b0a6a96b3bfcc932dbe0fa93ce1397e5704713d884cb70306d8",
        "Content-Type": "application/json"
      }
    };

    const body = {
      amount: parseFloat(valor),
      key: "suachave@pix",       // pode ser CPF, email ou outra chave
      description: "Pagamento via checkout",
      infoAdicionais: [
        { nome: "valor", valor: valor.toString() }
      ]
    };

    const apiRes = await axios.post(
      "https://pixgo.org/api/v1/checkout/",
      body,
      config
    );

    const pix = apiRes.data;

    return res.json({
      pix_key: pix.key,
      qr_code: pix.qrcodeImage
    });

  } catch (e) {
    return res.json({ error: e.message });
  }
}
