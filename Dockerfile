# lightweight to build image
#use node-18 version to build on alpine-linux
FROM node:18-alpine


#next part is working dir
WORKDIR /node-login-frontend

#TO COPY PACKAGES
COPY package*.json ./

# install dependencies-node modules
RUN npm install

#copy rem files-public and src files
COPY . .

#EXPOSE PORT
EXPOSE 3000

#run the server
CMD ["npm","start"]

