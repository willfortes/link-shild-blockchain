"use client"

import { addLink } from "@/services/Web3Service";
import { useState } from "react";
import hash from "object-hash";

export default function Home() {
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [fee, setFee] = useState("0");

  function onUrlChange(e) {
    setUrl(e.target.value);
  }

  function onFeeChange(e) {
    setFee(e.target.value);
  }

  function onClick() {
    const linkId = hash(url).slice(0, 8);
    setMessage("Realizando conexão com a blockchain...");
    addLink({ url, linkId, feeInWei: fee })
      .then(() => {
        setUrl("");
        setFee("0");
        setMessage(`Link http://localhost:3000/${linkId} criado com sucesso!`);
      })
      .catch((error) => {
        setMessage(error.message);
      });
  }

  return (
    <>
      <div className="container px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
          <div className="col-6">
            <img src="https://ajuda.foxbit.com.br/wp-content/uploads/2021/03/Blockchain.jpeg" className="d-block mx-lg-auto img-fluid" width="700" height="500" />
          </div>
          <div className="col-6">
            <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">LinkShild</h1>
            <p className="lead">Proteja seus links. Lucre com eles.</p>
            <hr/>
            <p>Cole a sua URL abaixo, defina a taxa por clique e conecte sua carteira para proteger seu link com a tecnologia blockchain.</p>
            <div className="form-floating mb-3">
              <input type="text" id="url" className="form-control" placeholder="URL" value={url || ""} onChange={onUrlChange}/>
              <label htmlFor="url">URL</label>
            </div>
            <div className="row mb-3">
              <div className="col-6">
                <div className="form-floating">
                  <input type="number" id="fee" className="form-control" placeholder="Fee" value={fee || ""} onChange={onFeeChange} />
                  <label htmlFor="fee">Fee</label>
                </div>
              </div>
              <div className="col-6">
                <button type="button" className="btn btn-primary w-100 h-100" onClick={onClick}>
                  Conectar e Criar Link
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