import { Button } from "@chakra-ui/react";
import {
  Card,
  Stack,
  CardHeader,
  Text,
  CardBody,
  CardFooter,
  Image,
  Heading,
  Divider,
  ButtonGroup,
  Select,
  useToast,
} from "@chakra-ui/react";

import React, { useEffect, useState } from "react";
import "./index.css";
import { div } from "framer-motion/client";
export default function App() {
  const [APIdata, setAPIdata] = useState([]);
  const [loader, setLoader] = useState(false);
  const [selectData, setSelectData] = useState([]);
  const [select, setSelect] = useState("comedy");
  const toast = useToast();
  function chooseOption(evt) {
    setSelect(evt.target.value);
  }
  useEffect(() => {
    setLoader(true);
    fetch(`https://jsonbek.uz/api/products?style=${select}`)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setAPIdata(res);
        console.log(res);
      })
      .catch(() => {
        return toast({
          title: "Error , Birozdan So'ng Qayta Urining!",
          description: "Malumot Olib kelishda Muammo bo'ldi!",
          status: "error",
          duration: 2000,
          isClosable: true,
        });
      })
      .finally(() => {
        setLoader(false);
      });
  }, [select]);

  if (loader) {
    return (
      <div className="div">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div>
      <Select
        onChange={chooseOption}
        value={select}
        placeholder="Select option">
        <option value="drama">Drama</option>
        <option value="comedy">Kulguli</option>
        <option value="romance">Ramantik</option>
        <option value="adventure">Sarguzasht</option>
      </Select>
      <div className="grid">
        {APIdata.map((el) => {
          return (
            <div key={el.id}>
              <Card maxW="sm">
                <CardBody>
                  <Image
                    width={400}
                    height={350}
                    src={el.image}
                    alt="Green double couch with wooden legs"
                    borderRadius="lg"
                  />
                  <Stack mt="6" spacing="3">
                    <Heading size="md">{el.title}</Heading>
                    <Text>{el.description}</Text>
                    <Text color="blue.600" fontSize="2xl">
                      {el.price + " So'm"}
                    </Text>
                  </Stack>
                </CardBody>
                <Divider />
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
