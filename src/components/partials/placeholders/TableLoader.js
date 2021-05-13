const TableLoader = ({
    headers  = ['Name', 'Actions'], 
    rowCount = 10
}) => 
    <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm mb-2">
        <thead className="bg-cool-gray-50 border-b border-gray-100 text-gray-200 uppercase">
            <tr>
                {
                    headers.map(header => <th className="px-6 py-3 font-semibold"><span className="bg-gray-200 rounded animate-pulse">{header}</span></th>)
                }
            </tr>
        </thead>
        <tbody>
            {
                [...Array(rowCount).keys()].map(k => 
                    <tr key={k}>
                        {
                            [...Array(headers.length).keys()].map(k => 
                                <th className="px-6 py-4">
                                    <div class="h-5 bg-gray-200 rounded animate-pulse"></div>
                                </th>
                            )
                        }
                    </tr>
                )
            }
        </tbody>
    </table>

export default TableLoader;