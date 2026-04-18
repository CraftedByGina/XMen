//we do our imports and required dependencies

const express = require('express')
const router = express.Router()
const indexController = require('../controller/indexController')

router.get('/',indexController.getMainPage)

console.log("indexController:", indexController);
module.exports = router