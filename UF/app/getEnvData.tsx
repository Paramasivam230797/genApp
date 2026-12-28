let data:any ={
  "tgw2_dpd": {
    "encryptionType": {
      "name": "encryptionType",
      "_type": "select",
      "selectionList": [
        "vault",
        "AESGCM",
        "AESCTR",
        "RSA",
        "PKI"
      ],
      "value": "",
      "enabled": true
    },
    "encryptionInfo": {
      "name": "encryptionInfo",
      "_type": "array",
      "items": [
        {
          "type": "vault",
          "url": "https://tpvault.toruslowcode.com/",
          "key": "990fe57ab14535c22b59b4771a46edcd134e50eed3ae8d44f4082d578c18e162",
          "token": ""
        },
        {
          "type": "AESGCM",
          "mode": "aes-256-gcm",
          "Key": "cSfpx7f167gAOV1kfQRgXx6r/iiPexSZZSTdanTdEh4=",
          "IVlength": "xNG4GyMAVaNtgLkXQ4K0gw=="
        },
        {
          "type": "AESCTR",
          "mode": "aes-256-ctr",
          "Key": "",
          "IVlength": ""
        },
        {
          "type": "RSA",
          "privateKey": "",
          "publicKey": ""
        },
        {
          "type": "PKI",
          "privateKey": "",
          "publicKey": ""
        }
      ],
      "enabled": true
    }
  }
};

const getEnvData = (dpdKey: string,method: string) => {
  let artifactName = dpdKey.split(":")[11];
  let result:any =data[artifactName]
  return result;
}
export default getEnvData