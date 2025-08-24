import booking from '../fixtures/booking.json'

describe('Booker API', () => {
  before('Create Token', () => {
    cy.createToken()
  })

  it('POST Create Booking', () => {
    cy.request({
      method: 'POST',
      url: '/booking',
      body: booking
    }).then(({ status, body}) => {
        expect(status).to.eq(200)
        Cypress.env('bookingid', body.bookingid) // Busca o campo criado no retorno (extração/extract)
        expect(body.booking.firstname).to.eq(booking.booking.firstname)
        expect(body.booking.lastname).to.eq('Castro')
        expect(body.booking.totalprice).to.eq(500)
        expect(body.booking.depositpaid).to.eq(true)
        expect(body.booking.bookingdates.checkin).to.eq('2025-08-26')
        expect(body.booking.bookingdates.checkout).to.eq('2025-08-30')
        expect(body.booking.additionalneeds).to.eq('Breakfast')
    })
  })


})