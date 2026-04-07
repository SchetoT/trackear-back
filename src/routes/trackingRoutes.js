import express from 'express';
import { trackPackageNacional, trackPackageEcommerce } from '../controllers/trackingCorreoArgentinoController.js';
import { getTrackingOca } from '../controllers/trackingOcaController.js';
import trackingAndreaniController from '../controllers/trackingAndreaniController.js';
import trackingFarController from '../controllers/trackingFarController.js';
import { getTrackingBuspackDetails } from '../controllers/trackingBuspackController.js';
import trackingUpsController from '../controllers/trackingUpsController.js';

const router = express.Router();

function validateTrackingParam(paramName) {
  return (req, res, next) => {
    const value = String(req.params[paramName] || '').trim();

    if (!value) {
      return res.status(400).json({
        error: `El parámetro ${paramName} es obligatorio`
      });
    }

    if (value.length < 6 || value.length > 40) {
      return res.status(400).json({
        error: `El parámetro ${paramName} tiene un formato inválido`
      });
    }

    if (!/^[a-zA-Z0-9-]+$/.test(value)) {
      return res.status(400).json({
        error: `El parámetro ${paramName} contiene caracteres no permitidos`
      });
    }

    req.params[paramName] = value;
    next();
  };
}

router.get('/nacional/:trackingNumber', validateTrackingParam('trackingNumber'), trackPackageNacional);
router.get('/ecommerce/:trackingNumber', validateTrackingParam('trackingNumber'), trackPackageEcommerce);
router.get('/andreani/:numeroEnvio', validateTrackingParam('numeroEnvio'), trackingAndreaniController.getTrackingDetails);
router.get('/oca/:numeroEnvio', validateTrackingParam('numeroEnvio'), getTrackingOca);
router.get('/far/:trackingNumber', validateTrackingParam('trackingNumber'), trackingFarController.getFarTrackingDetails);
router.get('/buspack/:trackingNumber', validateTrackingParam('trackingNumber'), getTrackingBuspackDetails);
router.get('/ups/:trackingNumber', validateTrackingParam('trackingNumber'), trackingUpsController.getTrackingUPSDetails);

export default router;