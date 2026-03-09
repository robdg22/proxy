export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          🛒 Tesco API Proxy
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            ✅ Proxy Status: Active
          </h2>
          <p className="text-gray-600 mb-4">
            API endpoint ready for GraphQL requests
          </p>
          <code className="bg-gray-100 p-2 rounded text-sm block">
            POST /api/tesco
          </code>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            🧪 Test the API
          </h3>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
{`curl -X POST https://your-deployment.vercel.app/api/tesco \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "query { taxonomy(storeId: \\"uk\\") { id name } }",
    "variables": {}
  }'`}
          </pre>
        </div>
      </div>
    </div>
  )
}