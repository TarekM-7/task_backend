import { Router } from 'express'
import { AuthController } from '../controllers/AuthController'
import {
    authValidator,
    emailValidator,
    loginValidator,
    tokenValidator
} from '../validators/authValidator'
import { handleInputErrors } from '../middleware/validation'

const router = Router()

router.post('/create-account', authValidator, handleInputErrors, AuthController.createAccount)

router.post('/confirm-account', tokenValidator, handleInputErrors, AuthController.confirmAccount)

router.post('/login', loginValidator, handleInputErrors, AuthController.login)

router.post(
    '/request-code',
    emailValidator,
    handleInputErrors,
    AuthController.requestConfirmationCode
)

router.post('/validate-token', tokenValidator, handleInputErrors, AuthController.validateToken)

router.post('/forgot-password', emailValidator, handleInputErrors, AuthController.forgotPassword)

export default router
