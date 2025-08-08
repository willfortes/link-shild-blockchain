"use client"

import { getLink, payLink } from "@/services/Web3Service";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";


export default function Home() {
    const params = useParams();

    const [message, setMessage] = useState("");
    const [link, setLink] = useState({ fee: "0" });

    useEffect(() => {
        setMessage("Realizando conexão com a blockchain...");
        getLink({ linkId: params.linkId })
          .then((link) => {
            setMessage("");
            if (link.url) {
                window.location.href = link.url;
            } else {
                setLink(link);
            }
          })
          .catch((error) => {
            setMessage(error.message);
          });
    }, [])

    function btnAccessLink() {
        setMessage("Realizando conexão com a blockchain...");
        payLink({ linkId: params.linkId, feeInWei: link.fee })
          .then(() => {
            setMessage("pagamento efetuado com sucesso!");
            return getLink({ linkId: params.linkId });
          })
          .then((link) => {
            if (link.url) {
                window.location.href = link.url;
            }
          }).catch((error) => {
              setMessage(error.message);
          })

    }

    return (
    <>
      <div className="container px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
          <div className="col-6">
            <img src="https://ajuda.foxbit.com.br/wp-content/uploads/2021/03/Blockchain.jpeg" className="d-block mx-lg-auto img-fluid" width="700" height="500" />
          </div>
          <div className="col-6">
            <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">Link Protegido</h1>
            <p className="lead">Este link está protegido pela LinkShild.</p>
            <hr/>
            <p>Para acessar o conteudo original, conecte sua carteira abaixo e confirme o pagamento da taxa de <strong>{link.fee} Wei</strong>.</p>
           
            <div className="row mb-3">
              <div className="col-6">
                <button type="button" className="btn btn-primary w-100 h-100" onClick={btnAccessLink}>
                  Pagar e acessar o link
                </button>
              </div>
            </div>
            {message && (
              <div className="alert alert-success p-3 col-12 mt-3" role="alert">
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}