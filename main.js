/* eslint require-atomic-updates: 0 */

const codeengine = require('codeengine');

class Helpers {
	/**
	 * Helper function to handle API requests and errors
	 * @param {string} method - The HTTP method
	 * @param {string} url - The endpoint URL
	 * @param {object} [body=null] - The request body
	 * @param {object} [headers=null] - The request headers
	 * @param {string} [content='application/json'] - Request body content type
	 * @returns {object} The response data
	 * @throws {error} If the request fails
	 */
	static async handleRequest(method, url, body = null, headers = null, contentType = 'application/json') {
		try {
			return await codeengine.sendRequest(method, url, body, headers, contentType);
		} catch (error) {
			console.error(
				`Error with ${method} request to ${url}\nPayload:\n${JSON.stringify(body, null, 2)}\nError:\n`,
				error
			);
			throw error;
		}
	}
}

const { handleRequest } = Helpers;

async function getCertifiedAttributes() {
	return await handleRequest('GET', '/api/entity/v1/properties/category');
}

async function getCertifiedAttributeUsage() {
	return await handleRequest('GET', '/api/entity/v1/properties/category/usage');
}

async function getCertifiedAttributesForEntity(entityType = 'DATA_SOURCE', entityId) {
	return await handleRequest('GET', `/api/entity/v1/properties/entity/${entityType}/${entityId}`);
}

async function createCertifiedAttribute(key, description = '', values) {
	await handleRequest('POST', '/api/entity/v1/properties/category', { key, description, values });
}

async function upsertCertifiedAttributes(entityType = 'DATA_SOURCE', entityId, certifiedAttributes) {
	await handleRequest('PUT', `/api/entity/v1/properties/entity/${entityType}/${entityId}`, certifiedAttributes);
}

async function approveSchedule(datasetId) {
	const attribute = [
		{
			key: 'Schedule',
			values: ['Approved']
		}
	];
	await upsertCertifiedAttributes('DATA_SOURCE', datasetId, attribute);
}
