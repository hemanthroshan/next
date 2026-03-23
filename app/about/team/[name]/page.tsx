import React from 'react'

const DynamicRoute = async ({params}: {params: {name: string}}): Promise<any> => {
  const value = (await params).name
    return (
        <div>DynamicRoute {value}</div>
    )    
}

export default DynamicRoute