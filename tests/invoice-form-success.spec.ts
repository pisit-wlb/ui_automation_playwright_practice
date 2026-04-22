import { test, expect } from '@playwright/test';

test('การทดสอบการกรอกข้อมูลใบเสร็จคำสั่งซื้อ และ ตรวจสอบข้อมูลของใบเสร็จ', async ({ page }) => {
	await test.step('เข้าสู้หน้าเว็ปไซต์', async () => {
		await page.goto('/invoice');
	});

	await test.step('เลือกชนิดของ Form', async () => {
		await page.getByTestId('invoice-type-select').selectOption({ label: 'Tax Invoice'});
	});

	await test.step('กรอกข้อมูล Tax Invoice ของ C-Level Consulting', async () => {
		const itemInput = page.getByTestId('row-1-name');
		await expect(itemInput).toBeVisible();
		await itemInput.fill('C-Level Consulting');
	});

	await test.step('เลือกประเภทของ Category ของสินค้า ', async () => {
		const selectCategory = page.getByTestId('row-1-category');
		await selectCategory.fill('Consulting');
	});

	await test.step('กรอกราคาของสินค้า', async () => {
		const itemPrice = page.getByTestId('row-1-unit-price');
		await itemPrice.fill('2000');
	});

	await test.step('กรอกจำนวนสินค้า', async () => {
		const itemQuantity = page.getByTestId('row-1-qty');
		await itemQuantity.clear();
		await itemQuantity.fill('4');
	});

	await test.step('ตรวจสอบยอดรวมสินค้า และภาษีมูลค่าเพิ่ม', async () => {
		const totalPrice = page.getByTestId('row-1-total');
		await page.locator('body').click();
		await expect(totalPrice).toHaveAttribute('value', '8,000.00');
	});

	await test.step('แก้ไขราคาสินค้าให้เป็นไปตามส่วนลด', async () => {
		const totalPrice = page.getByTestId('row-1-total');
		await totalPrice.clear();
		await totalPrice.fill('6500');
	});

	await test.step('ตรวจสอบยอดรวมสินค้าหลังการเปลี่ยนราคา', async () => {
		const totalPrice = page.getByTestId('row-1-total');
		await page.locator('body').click();
		await expect(totalPrice).toHaveAttribute('value', '6,500.00');
	});

	await test.step('ตรวจสอบ Subtotal', async () => {
		const subTotalSum = page.getByTestId('summary-subtotal');
		await expect(subTotalSum).toHaveText('6,500.00');
	});

	await test.step('ตรวจสอบภาษีมูลค่าเพิ่ม', async () => {
		const totalVat = page.getByTestId('summary-vat');
		await expect(totalVat).toHaveText('455.00');
	});

	await test.step('ตรวจสอบ Grand Total', async () => {
		const grandTotalsum = page.getByTestId('summary-grand-total');
		await expect(grandTotalsum).toHaveText('6,955.00');
	});
});