import { Router } from "express"
import { body, param } from "express-validator"
import { createProduct, deleteProduct, getProducts, updataAvailability, updateProduct } from "./Handlers/product"
import { handleInputErrors } from "./middlewares"
import { getProductByID } from "./Handlers/product"

const router = Router()
/**
 * @swagger
 * components:
 *  schemas:
 *     Product:
 *      type: object
 *      properties:
 *         id:
 *          type: integer
 *          description: The Products ID
 *          example: 1
 *         name:
 *          type: string
 *          description: The Product name
 *          example: Monitor curvo de 20 pulgadas
 *         price:
 *          type: integer
 *          description: The Product price
 *          example: 300
 *         availability:
 *          type: boolean
 *          description: The Product availability
 *          example: true
 */

/**
 * @swagger
 * /api/products:
 *  get:
 *   summary: Get a list of products
 *   tags: 
 *    - Products
 *   description: Get a list of products
 *   responses:
 *    200:
 *     description: Successful respnse
 *     content: 
 *       application/json:
 *          schema:
 *              type: array
 *              items:  
 *                  $ref: '#/components/schemas/Product'
 */
router.get('/', getProducts)

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a product by ID 
 *     tags: 
 *      - Products
 *     description: Return a product based on its unique ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the products to retrieve
 *         schema:
 *           type: integer
 *     responses:
 *      200:
 *         description: Successful response
 *         content:
 *           application/json:
 *              schema:
 *                  $ref: '#/components/schemas/Product'
 *      404:
 *          description: Not found
 *      400:
 *         description: Bad request - Invalid ID
 * 
 * */



router.get('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    getProductByID
)

/**
 * @swagger
 * /api/products:
 *  post:
 *      summary: Create a new product
 *      tags:
 *          - Products
 *      description: Return a new record in the database
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor curvo de 20 pulgadas"
 *                          price:
 *                              type: number
 *                              example: 300
 *      responses:
 *          201:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad request - Invalid input
 */

router.post('/', 
    body('name')
    .notEmpty().withMessage('El nombre es requerido'),
    body('price')
        .notEmpty().withMessage('El precio es requerido')
        .isNumeric().withMessage('El precio debe ser un número')
        .custom(value => value > 0).withMessage('El precio debe ser mayor a 0'),
    handleInputErrors,
    createProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *      summary: Update a product with user input
 *      tags:
 *          - Products
 *      description: Returns the updated product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor curvo de 20 pulgadas"
 *                          price:
 *                              type: number
 *                              example: 300
 *                          availability: 
 *                              type: boolean
 *                              example: true
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad request - Invalid input
 *          404: 
 *              description: Product not found
 * 
 */

router.put('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    body('name')
        .notEmpty().withMessage('El nombre es requerido'),
    body('price')
        .notEmpty().withMessage('El precio es requerido')
        .isNumeric().withMessage('El precio debe ser un número')
        .custom(value => value > 0).withMessage('El precio debe ser mayor a 0'),
    body('availability')
        .isBoolean().withMessage('Valor para disponibilidad no valido'),
    handleInputErrors,
    updateProduct)

/**
 * @swagger
 * /api/products/{id}:
 *  delete:
 *      summary: Delete a product by ID
 *      tags:
 *          - Products
 *      description: Returns the deleted product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          type:
 *              integer
 *      responses:
 *          200:
 *              description: Product deleted
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: "Product deleted"
 *          400:
 *              description: Bad request - Invalid ID
 *          404:
 *              description: Product not found
 * 
 */


router.delete('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    deleteProduct
) 

/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *      summary: Update the availability
 *      tags:
 *          - Products
 *      description: Returns the updated product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad request - Invalid ID
 *          404: 
 *              description: Product not found
 */

router.patch('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    updataAvailability
) 

export default router 