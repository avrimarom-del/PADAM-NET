import express from "express";
import { getQueryResult, getRecentLinks, saveLink, getSavedLinks } from '../controllers/linkController'; // alt shift o
const router = express.Router();

router.get('/recent/:userId',getRecentLinks)

router.post('/save',saveLink)

router.get('/search',getQueryResult)

router.get('/saved/:userId',getSavedLinks)

export default router;
